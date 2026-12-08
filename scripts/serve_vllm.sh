#!/usr/bin/env bash
# ==============================================================================
# NEXUS ONE — AMD ROCm vLLM Production Server Launcher
# Optimisé pour GPU AMD Instinct (MI300X, MI250) et Radeon RX 7900 XTX
# ==============================================================================

set -euo pipefail

MODEL_ID=${MODEL_ID:-"meta-llama/Llama-3.3-70B-Instruct"}
HOST=${HOST:-"0.0.0.0"}
PORT=${PORT:-8000}
TP_SIZE=${TP_SIZE:-1}
MAX_MODEL_LEN=${MAX_MODEL_LEN:-8192}
GPU_MEM_UTIL=${GPU_MEM_UTIL:-0.90}

echo "=========================================================="
echo "⚡ NEXUS ONE - AMD ROCm vLLM Model Server"
echo "Target Model       : ${MODEL_ID}"
echo "Binding Address    : http://${HOST}:${PORT}/v1"
echo "Tensor Parallelism : ${TP_SIZE}"
echo "=========================================================="

# Export des optimisations AMD ROCm
export ROC_ENABLE_PRE_VEGA=0
export TORCH_BLAS_PREFER_HIPBLASLT=1
export VLLM_USE_ROCM=1
export HIP_VISIBLE_DEVICES=${HIP_VISIBLE_DEVICES:-"0"}

# Si GPU Radeon Consumer (RDNA3 gfx1100), décommenter si nécessaire:
# export HSA_OVERRIDE_GFX_VERSION=11.0.0

echo "🔍 Vérification de la présence de rocm-smi..."
if command -v rocm-smi &> /dev/null; then
    rocm-smi --showid --showtemp || true
else
    echo "⚠️ rocm-smi non trouvé (normal si dans un conteneur non privilégié)"
fi

echo "🚀 Démarrage de vLLM avec backend ROCm..."
exec python3 -m vllm.entrypoints.openai.api_server \
    --model "${MODEL_ID}" \
    --host "${HOST}" \
    --port "${PORT}" \
    --dtype bfloat16 \
    --tensor-parallel-size "${TP_SIZE}" \
    --max-model-len "${MAX_MODEL_LEN}" \
    --gpu-memory-utilization "${GPU_MEM_UTIL}" \
    --trust-remote-code
