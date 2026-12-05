import { Fragment } from 'react';
import { portfolio as p, type Project } from '../data/portfolio';
import { publicAsset } from '../lib/assets';
import { cx } from '../lib/cx';

function ArtGraphic({ art }: { art: Project['art'] }) {
  if (art === 'support')
    return (
      <svg viewBox="0 0 640 340" fill="none">
        <g stroke="currentColor" opacity=".25">
          <path d="M0 170h640M320 0v340" />
          <circle cx="320" cy="170" r="142" />
          <circle cx="320" cy="170" r="102" />
          <circle cx="320" cy="170" r="62" />
          <path d="M40 290 200 130l130 80L520 50M70 70l160 160 190-100 160 170" />
        </g>
        <path d="M85 220h125l80-100h100l80 100h85" stroke="currentColor" strokeWidth="2" />
        <g fill="currentColor">
          <circle cx="85" cy="220" r="8" />
          <circle cx="210" cy="220" r="8" />
          <circle cx="290" cy="120" r="8" />
          <circle cx="390" cy="120" r="8" />
          <circle cx="470" cy="220" r="8" />
          <circle cx="555" cy="220" r="8" />
        </g>
        <circle cx="340" cy="170" r="30" fill="currentColor" />
        <path d="m329 170 8 8 15-17" stroke="var(--surface)" strokeWidth="3" />
      </svg>
    );
  if (art === 'rag')
    return (
      <svg viewBox="0 0 640 340" fill="none">
        <g stroke="currentColor" opacity=".25">
          <circle cx="350" cy="170" r="142" />
          <circle cx="350" cy="170" r="110" />
          <path d="M0 170h640M350 0v340" />
        </g>
        <g stroke="currentColor" strokeWidth="1.5">
          <path d="M144 63h136l34 35v161H144z" fill="currentColor" fillOpacity=".08" />
          <path d="M172 90h136l34 35v161H172z" fill="currentColor" fillOpacity=".12" />
          <path d="M205 120h118l33 34v148H205z" fill="currentColor" fillOpacity=".16" />
          <path d="M229 172h98m-98 23h98m-98 23h75m-75 23h88m-88 23h48" opacity=".5" />
          <path d="M370 175h72m-13-10 13 10-13 10" />
          <circle cx="488" cy="175" r="39" />
          <path d="m474 175 10 10 18-22" strokeWidth="2" />
        </g>
      </svg>
    );
  if (art === 'agri' || art === 'pest')
    return (
      <svg viewBox="0 0 640 340" fill="none">
        <g stroke="currentColor" opacity=".2">
          <path d="M0 85h640M0 170h640M0 255h640M160 0v340M320 0v340M480 0v340" />
          <circle cx="320" cy="170" r="140" />
        </g>
        <g stroke="currentColor" strokeWidth="1.5">
          <path d="M240 272C195 167 287 85 424 48c0 134-49 237-184 224Z" fill="currentColor" fillOpacity=".12" />
          <path d="M223 300 404 68M251 256l-12-84m31 56 76 5m-52-36-8-84m31 57 61 1m-37-35-2-48" />
          <path d="M192 116V77h39m171 0h39v39M192 239v39h39m171 0h39v-39" strokeDasharray="3 4" />
        </g>
        <circle cx="312" cy="185" r="8" fill="currentColor" />
        <circle cx="312" cy="185" r="22" stroke="currentColor" strokeDasharray="3 5" />
      </svg>
    );
  return (
    <svg viewBox="0 0 640 340" fill="none" stroke="currentColor">
      <circle cx="320" cy="170" r="124" opacity=".25" />
      <path
        d="M200 240h240M230 214h180l-22-27v-70h-28V90h-80v27h-28v70zM265 90V65m110 25V65M290 90V65m60 25V65"
        strokeWidth="2"
      />
      <path d="M0 170h640M320 0v340" opacity=".15" />
    </svg>
  );
}

export default function ProjectArt({ project, large = false }: { project: Project; large?: boolean }) {
  const cover = publicAsset(project.cover?.src);
  return (
    <div className={cx('project-art', `art-${project.art}`, large && 'art-large')}>
      {cover && project.cover ? (
        <img
          src={cover}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          loading="lazy"
        />
      ) : (
        <>
          <div className="art-label" aria-hidden="true">
            <span>{project.artLabel}</span>
            <span>↗</span>
          </div>
          <div className="art-graphic" aria-hidden="true">
            <ArtGraphic art={project.art} />
          </div>
          <div className="art-bottom">
            <span>{project.artCaption}</span>
            <span className="art-steps" aria-hidden="true">
              {project.artSteps.map((step, i) => (
                <Fragment key={step}>
                  {i > 0 && <span> → </span>}
                  {step}
                </Fragment>
              ))}
            </span>
          </div>
          <span className="sr-only">
            {p.labels.artDescription}: {project.artCaption}
          </span>
        </>
      )}
    </div>
  );
}
