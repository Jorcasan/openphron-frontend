import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import image from '../../../../../AImarketplace/assets/oracleImage.webp'

import useOracles from '../../../../../AImarketplace/hooks/useOracles';
import './index.scss'
import { styledString } from '../../../../../AImarketplace/utils';

const AILibrary = () => {
  const { someOracles } = useOracles();

  return (
    <div className="ai-library-container">
      <h1 className="section-title"><Link to="/oracle" >AI Library</Link></h1>
      <hr />
      <div className='ai-category-container'>
        <div className='ai-category'>
          <h3>DeepAI</h3>
          <h3>Sports</h3>
          <h3>Finance</h3>
          <h3>Game</h3>
          <h3>StarryAI</h3>
        </div>
        <hr />
      </div>
      <div className="ai-card-grid">
        {
          someOracles.map((oracle, i) => (
            <OracleCard oracleId={oracle.id} name={oracle.name} />
          ))
        }
      </div>
    </div>

  );
};

const OracleCard = (props) => {
  const { name, oracleId } = props
  const navigate = useNavigate();

  const goOracle = () => {
    navigate(`/oracle/detail/${oracleId}`)
  }


  return (
    <div className="oracle-card" onClick={goOracle}>
      <img className='card-image' src={image} />
      <div className="card-title">{name}</div>
    </div>
  )
}

export default AILibrary;
