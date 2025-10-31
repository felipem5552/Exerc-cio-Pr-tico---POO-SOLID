class Jogador {
  private estado: string

  constructor() {
    this.estado = "Offline"
  }

  // Método para ficar online
  ficarOnline(): void {
    if (this.estado === "Offline") {
      this.estado = "Online"
      console.log("Jogador agora está online.")
    } else {
      console.log("Falha: não pode ficar online neste estado.")
    }
  }

  // Método para iniciar jogo
  iniciarJogo(): void {
    if (this.estado === "Online") {
      this.estado = "Em Jogo"
      console.log("Jogador agora está em jogo.")
    } else {
      console.log("Falha: não pode iniciar jogo neste estado.")
    }
  }

  // Método para pausar jogo
  pausarJogo(): void {
    if (this.estado === "Em Jogo") {
      this.estado = "Pausado";
      console.log("Jogo pausado.")
    } else {
      console.log("Falha: não pode pausar jogo neste estado.")
    }
  }

  // Método para desconectar
  desconectar(): void {
    if (this.estado === "Pausado" || this.estado === "Em Jogo" || this.estado === "Online") {
      this.estado = "Offline"
      console.log("Jogador agora está offline.")
    } else {
      console.log("Falha: já está offline.")
    }
  }
}


let jogador = new Jogador()
jogador.ficarOnline()   // Jogador agora está online
jogador.iniciarJogo()    // Jogador agora está em jogo
jogador.pausarJogo()     // Jogo pausado
jogador.desconectar()    // Jogador agora está offline
