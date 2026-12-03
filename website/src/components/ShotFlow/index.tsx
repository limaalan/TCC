import React from 'react';
import styles from './styles.module.css';

const steps = [
  {
    number: '01', owner: 'Cliente', tone: 'client', title: 'Entrada e efeitos locais',
    description: 'Verifica o intervalo local e antecipa o consumo de munição. Reproduz os efeitos e envia os dados do disparo com o timestamp ajustado.',
  },
  {
    number: '02', owner: 'Servidor', tone: 'server', title: 'Validação e consumo de munição',
    description: 'Identifica o remetente, valida os dados e verifica o saldo de munição. A cadência dos pedidos não é validada no servidor.',
  },
  {
    number: '03', owner: 'Servidor', tone: 'server', title: 'Consulta ao histórico',
    description: 'Consulta o histórico usando o timestamp do disparo menos 100 ms e reposiciona as hitboxes auxiliares. Não reverte toda a simulação.',
  },
  {
    number: '04', owner: 'Servidor', tone: 'server', title: 'Cálculo de colisões e dano',
    description: 'Executa os raycasts com os atributos da arma, a dispersão e a região atingida. Aplica dano e, quando necessário, atualiza morte e pontuação.',
  },
  {
    number: '05', owner: 'Cliente e servidor', tone: 'client', title: 'Atualização dos clientes',
    description: 'O servidor comunica munição, impactos e vida. Cada cliente atualiza a interface e os efeitos correspondentes.',
  },
];

export default function ShotFlow() {
  return <figure className={styles.flow} aria-label="Etapas do processamento de um disparo">
    <ol className={styles.list} role="list">
      {steps.map(step => <li key={step.number} className={`${styles.step} ${styles[step.tone]}`}>
        <p className={styles.owner}>{step.number} · {step.owner}</p>
        <h3 className={styles.title}>{step.title}</h3>
        <p className={styles.description}>{step.description}</p>
      </li>)}
    </ol>
    <figcaption className={styles.note}>A movimentação e o intervalo entre disparos continuam sob responsabilidade do cliente.</figcaption>
  </figure>;
}
