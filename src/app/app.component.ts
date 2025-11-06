import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface SimulacaoResultado {
  valorImovel: number;
  valorParaSimulacao: number;
  valorEntrada: number;
  valorFinanciadoSemJuros: number;
  valorFinanciadoComJuros: number;
  valorParcelas: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  readonly FINANCIAMENTO_CAIXA = 0.8;
  readonly MULTIPLICADOR_PARCELA = 2.5;
  readonly QUANTIDADE_MESES = 420;

  valorImovel = 0;
  valorImovelTexto = '';

  updateValorImovel(event: Event): void {
    const input = event.target as HTMLInputElement;
    const somenteDigitos = input.value.replace(/\D/g, '');

    if (!somenteDigitos) {
      this.valorImovel = 0;
      this.valorImovelTexto = '';
      return;
    }

    const valor = parseInt(somenteDigitos, 10) / 100;
    this.valorImovel = valor;
    this.valorImovelTexto = this.formatar(valor);
  }

  formatarValorImovel(): void {
    this.valorImovelTexto = this.valorImovel ? this.formatar(this.valorImovel) : '';
  }

  private formatar(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2
    }).format(valor);
  }

  get simulacaoBase(): SimulacaoResultado | null {
    if (!this.valorImovel) {
      return null;
    }

    return this.criarSimulacao();
  }

  get simulacaoComEntrada(): SimulacaoResultado | null {
    const base = this.simulacaoBase;
    if (!base) {
      return null;
    }

    return this.criarSimulacaoComEntrada();
  }

  private criarSimulacao(): SimulacaoResultado {
    const valorParaSimulacao = this.valorImovel;
    const valorFinanciadoSemJuros = this.valorImovel * this.FINANCIAMENTO_CAIXA;
    const valorEntrada = Math.max(valorParaSimulacao - valorFinanciadoSemJuros, 0);
    const valorFinanciadoComJuros = valorParaSimulacao * this.MULTIPLICADOR_PARCELA;
    const valorParcelas = (valorFinanciadoSemJuros / this.QUANTIDADE_MESES) * this.MULTIPLICADOR_PARCELA;

    return {
      valorImovel: this.valorImovel,
      valorParaSimulacao,
      valorEntrada,
      valorFinanciadoSemJuros,
      valorFinanciadoComJuros,
      valorParcelas
    };
  }

  private criarSimulacaoComEntrada(): SimulacaoResultado {
    const valorParaSimulacao = this.valorImovel + (this.valorImovel - 
        ( this.valorImovel * this.FINANCIAMENTO_CAIXA )
    );
    
    const valorFinanciadoSemJuros = valorParaSimulacao * this.FINANCIAMENTO_CAIXA;
    const valorEntrada = 0;
    const valorFinanciadoComJuros = valorParaSimulacao * this.MULTIPLICADOR_PARCELA;
    const valorParcelas = (valorFinanciadoSemJuros / this.QUANTIDADE_MESES) * this.MULTIPLICADOR_PARCELA;

    return {
      valorImovel: this.valorImovel,
      valorParaSimulacao,
      valorEntrada,
      valorFinanciadoSemJuros,
      valorFinanciadoComJuros,
      valorParcelas
    };
  }
}

