from django.shortcuts import render
from django.contrib.auth.decorators import login_required

import json
import os
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from google import genai
from google.genai import types

@login_required
def pagina_inicial(request):
    return render(request, 'index.html')

@login_required
def pagina_notas(request):
    return render(request, 'notas.html')

@login_required
def pagina_landingpage(request):
    return render(request, 'landingpage.html')

# A chave fica apenas no servidor (nunca no JS)
client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))

@require_POST
def perguntar_ia(request):
    # 1. Bloqueia requisições gigantes logo na entrada
    if len(request.body) > 5000:
        return JsonResponse({"erro": "Texto muito longo."}, status=413)

    try:
        dados = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"erro": "Formato inválido."}, status=400)

    # 2. Garante que é texto e corta no limite máximo (ex: 500 caracteres)
    prompt_usuario = str(dados.get("prompt", "")).strip()[:500]
    if not prompt_usuario:
        return JsonResponse({"erro": "Digite alguma coisa."}, status=400)

    try:
        # 3. Envia para o Gemini com instruções fixas no servidor
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt_usuario,
            config=types.GenerateContentConfig(
                system_instruction="Você é um assistente útil e direto. Responda em português.",
                temperature=0.5,
            ),
        )
        return JsonResponse({"resposta": response.text})

    except Exception:
        return JsonResponse({"erro": "A IA não respondeu agora."}, status=502)