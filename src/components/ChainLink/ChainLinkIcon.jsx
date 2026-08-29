import "./ChainLinkIcon.css";

function ChainLinkIcon({ size = 100 }) {
  return (
    <div
      className='chain-link-icon'
      style={{
        width: size,
        height: size,
      }}
    >
      <div className='chain-link chain-link-back'>
        <div className='chain-link-inner' />
      </div>

      <div className='chain-link chain-link-front'>
        <div className='chain-link-inner' />
      </div>
    </div>
  );
}

export default ChainLinkIcon;
