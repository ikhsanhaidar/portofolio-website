import Icon, { type IconName } from './Icon';

export function techIconName(name: string): IconName {
  const t = name.toLowerCase();
  return /python/.test(t)
    ? 'python'
    : /react/.test(t)
      ? 'atom'
      : /sql|qdrant|dagshub/.test(t)
        ? 'database'
        : /docker/.test(t)
          ? 'container'
          : /tensorflow|keras|scikit|mlflow/.test(t)
            ? 'brain'
            : /opencv/.test(t)
              ? 'scan'
              : /ollama|e5/.test(t)
                ? 'cpu'
                : /git/.test(t)
                  ? 'github'
                  : /fastapi|flask|streamlit/.test(t)
                    ? 'terminal'
                    : /pymupdf/.test(t)
                      ? 'file'
                      : 'code';
}

export default function TechIcon({ name }: { name: string }) {
  const icon = techIconName(name);
  return (
    <span className={`tech-icon tech-${icon}`}>
      <Icon name={icon} size={15} />
    </span>
  );
}
