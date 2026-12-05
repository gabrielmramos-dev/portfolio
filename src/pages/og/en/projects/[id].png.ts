import type { APIRoute, GetStaticPaths } from 'astro';
import { visibleProjects } from '../../../../data/projects';
import { projectOgImage } from '../../../../lib/og';

// Imagem de compartilhamento de cada estudo de caso (en), gerada na montagem do site.
export const getStaticPaths: GetStaticPaths = () =>
  visibleProjects.map((p) => ({ params: { id: p.id }, props: { title: p.title, tech: p.tech } }));

export const GET: APIRoute = ({ props }) => {
  const { title, tech } = props as { title: string; tech: string[] };
  return projectOgImage({ title, tech, lang: 'en' });
};
