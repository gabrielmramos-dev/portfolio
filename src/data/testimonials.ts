// Recomendações recebidas no LinkedIn. O texto em português é o original, sem edição.
// O inglês é tradução e aparece marcado como tal na página.
export interface Testimonial {
  id: string;
  /** Experiência a que a recomendação se refere. */
  entry: 'prodam';
  name: string;
  /** Cargo como está no perfil do LinkedIn. */
  title: string;
  profileUrl: string;
  relation: { pt: string; en: string };
  date: { pt: string; en: string };
  text: { pt: string[]; en: string[] };
}

export const testimonials: Testimonial[] = [
  {
    id: 'adinaildo-ribeiro',
    entry: 'prodam',
    name: 'Adinaildo Ribeiro',
    title: 'Solutions Architect',
    profileUrl: 'https://www.linkedin.com/in/adinaildo-ribeiro/',
    relation: { pt: 'trabalhou na mesma equipe', en: 'worked on the same team' },
    date: { pt: 'dezembro de 2026', en: 'December 2026' },
    text: {
      pt: [
        'Trabalhei com o Gabriel em um projeto desafiador onde criamos soluções com IA embarcada suportando o ciclo de desenvolvimento de sistemas corporativos.',
        'Gabriel entrou no projeto e rapidamente se adaptou, sempre trazendo insights e colaborando para a evolução da solução tanto com olhar técnico quanto de negócio.',
      ],
      en: [
        'I worked with Gabriel on a challenging project where we built solutions with embedded AI supporting the development lifecycle of enterprise systems.',
        'Gabriel joined the project and quickly adapted, always bringing insights and collaborating on the evolution of the solution, with both a technical and a business perspective.',
      ],
    },
  },
];
