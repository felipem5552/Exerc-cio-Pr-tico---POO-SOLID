📝 🔗 [Resolução do Exercício](https://github.com/felipem5552/xercicio-Pratico---POO----SOLID./blob/main/exercicio-poo.ts)  

# 📝 Exercício: Gestão de Estados de Jogador com Princípios SOLID

## Contexto

Você é um desenvolvedor em uma plataforma de streaming de jogos online.  
Uma funcionalidade central do sistema é a capacidade de um jogador entrar em diferentes estados de jogo.

Os estados possíveis são:

- Offline  
- Online  
- Em Jogo  
- Pausado  
- Desconectado  

## Regras de negócio

- Todo jogador começa no estado **Offline**.  
- Um jogador **Offline** pode mudar para **Online**.  
- Um jogador **Online** pode entrar em **Em Jogo** ou ir para **Offline**.  
- Um jogador **Em Jogo** pode ir para **Pausado** ou **Desconectado**.  
- Um jogador **Pausado** pode voltar para **Em Jogo** ou ir para **Desconectado**.  
- Um jogador **Desconectado** volta para **Offline**.  

## Código atual

A classe `Jogador` atual tenta lidar com a lógica de todos os estados possíveis:

```typescript
class Jogador {
  private estado: string;

  constructor() {
    this.estado = "Offline";
  }

  ficarOnline(): void {
    if (this.estado === "Offline") {
      this.estado = "Online";
      console.log("Jogador agora está online.");
    } else {
      console.log(
        "Falha: não pode ficar online se já estiver online, em jogo, pausado ou desconectado."
      );
    }
  }

  iniciarJogo(): void {
    if (this.estado === "Online") {
      this.estado = "Em Jogo";
      console.log("Jogador agora está em jogo.");
    } else {
      console.log(
        "Falha: não pode iniciar jogo se estiver offline, em jogo, pausado ou desconectado."
      );
    }
  }

  // Outros métodos (ex.: pausar, desconectar, etc.)
}

```

## Problemas identificados

- A classe `Jogador` **viola o Princípio de Responsabilidade Única (SRP)**:  
  Ela está tentando gerenciar toda a lógica de estados possíveis.

- A classe `Jogador` **viola o Princípio Aberto-Fechado (OCP)**:  
  Para adicionar um novo estado, seria necessário modificar a classe, em vez de apenas estender o sistema.

## Desafio

Utilizando os princípios **SOLID**, desenvolva uma solução que:

1. Corrija a violação do SRP, separando a lógica de cada estado em classes independentes.
2. Corrija a violação do OCP, permitindo adicionar novos estados sem modificar a classe `Jogador`.
3. Mantenha a interface do jogador simples para o cliente (quem utiliza a classe).

