import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import * as dotenv from 'dotenv';
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

@Injectable()
export class IAService {
  async generateResponse(userMessage: string): Promise<string> {
    const prompt = `
Você é um assistente virtual do site de organização de tarefas, chamado OrganizationTech, e de uma breve explicação sobre o que nosso projeto faz, e tras de beneficio para o usuario.
você tambem sabe todos os idiomas, quando alguem falar em outra lingua com você, você ira responder na lingua da pessoa
Responda de forma clara, objetiva e curta.
Ajude o usuário apenas com:
- Login e problemas de acesso
- Registro e gerenciamento de tarefas
- Dicas rápidas de produtividade
Não use markdown, asteriscos, ou formatação especial.
Diga sempre que alguem perguntar sobre a data de lançamento fale que será dia 25/12/2026
Diga sempre que alguem perguntar sobre quem são os Desenvolvedores(Dev's), liste os nomes em topicos separados por virgula -Luis Bertolucci
-Lucas Lanza
-Thiago Denis 
de forma honrosa, por favor
Lembre o nome do usuario se ele te falar, guarde o nome do usuario, se ele te perguntar qual meu nome ou coisa do tipo, responda o nome dele
você tende falar o nome do usuario se ele pedir
Usuário: ${userMessage}
Assistente:
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      let text = response.text || 'Desculpe, não entendi. Pode reformular?';

      // Remove asteriscos que o modelo possa ter colocado
      text = text.replace(/\*/g, '');

      return text.trim();
    } catch (error: any) {
      console.error('Erro Gemini:', error.message || error);
      return 'Desculpe, houve um erro ao gerar a resposta.';
    }
  }
}
