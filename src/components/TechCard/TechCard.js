import React from "react";
import Link from "@docusaurus/Link";

export default function TechCard({ title, description, icon, link, tag }) {
  return (
    <Link
      to={link}
      className='tech-card'
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className='tech-card-inner'>
        {tag && <span className='tech-card-tag'>{tag}</span>}

        <div className='tech-card-icon-wrap'>
          <img src={icon} alt={`${title} icon`} className='tech-card-icon' />
        </div>

        <h3 className='tech-card-title'>{title}</h3>

        {description && <p className='tech-card-desc'>{description}</p>}
      </div>
    </Link>
  );
}
