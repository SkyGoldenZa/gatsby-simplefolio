import React from 'react';
import Fade from 'react-reveal/Fade';
import PropTypes from 'prop-types';

const Title = ({ title, subtitle }) => (
  <Fade bottom duration={1000} delay={300} distance="0px">
    <div className="section-header">
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  </Fade>
);

Title.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

Title.defaultProps = {
  subtitle: '',
};

export default Title;
