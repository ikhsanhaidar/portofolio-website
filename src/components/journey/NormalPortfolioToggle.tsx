export default function NormalPortfolioToggle({ skip = false }: { skip?: boolean }) {
  return (
    <button type="button" className="journey-normal" data-normal-portfolio="">
      {skip ? 'Skip interactive mode' : 'Back to normal portfolio'}
      <span aria-hidden="true">↗</span>
    </button>
  );
}
