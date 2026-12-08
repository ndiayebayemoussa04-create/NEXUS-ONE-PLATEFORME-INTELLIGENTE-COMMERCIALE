# Déploiement vLLM sur Accélérateurs AMD ROCm

Ce guide documente le déploiement de modèles Open-Weight (ex: Llama-3.3-70B, Mistral-NeMo, Qwen2.5) sur GPU AMD à l'aide de **ROCm** et **vLLM**.

---

## 1. Prérequis Matériels & Logiciels

- **GPU AMD supportés :**
  - AMD Instinct MI300X / MI300A (`gfx942`)
  - AMD Instinct MI250X / MI210 (`gfx90a`)
  - AMD Radeon RX 7900 XTX / Pro W7900 (`gfx1100`)
- **Pilote AMD GPU :** ROCm 6.1+ ou ROCm 6.2+
- **Docker** avec support de `/dev/kfd` et `/dev/dri`

---

## 2. Lancement Rapide via Docker (Image Officielle ROCm vLLM)

```bash
docker run -it --network=host \
  --device=/dev/kfd \
  --device=/dev/dri \
  --group-add video \
  --ipc=host \
  --cap-add=SYS_PTRACE \
  --security-opt seccomp=unconfined \
  -e HSA_OVERRIDE_GFX_VERSION=11.0.0 \
  -e TORCH_BLAS_PREFER_HIPBLASLT=1 \
  -v ~/.cache/huggingface:/root/.cache/huggingface \
  rocm/vllm:rocm6.2_mi300_ubuntu22.04 \
  python3 -m vllm.entrypoints.openai.api_server \
    --model meta-llama/Llama-3.3-70B-Instruct \
    --host 0.0.0.0 \
    --port 8000 \
    --dtype bfloat16 \
    --gpu-memory-utilization 0.92 \
    --max-model-len 8192 \
    --tensor-parallel-size 1
```

*Remarque pour Radeon 7900 XTX / W7900 : Définir `HSA_OVERRIDE_GFX_VERSION=11.0.0`.*  
*Pour MI300X : Utiliser `rocm/vllm:rocm6.2_mi300_ubuntu22.04` directement.*

---

## 3. Configuration dans NEXUS ONE

Une fois le serveur vLLM lancé :
1. Rendez-vous dans l'onglet **"AMD ROCm Hub"** de NEXUS ONE.
2. Entrez l'URL de l'endpoint : `http://localhost:8000/v1` (ou votre IP serveur AMD).
3. Cliquez sur **"Tester la connexion AMD ROCm"**.
4. Le système envoie une requête de diagnostic `/v1/models` et effectue un micro-benchmark de latence.
5. Dès validation, le badge passe immédiatement à `🟢 AMD GPU VERIFIED`.
