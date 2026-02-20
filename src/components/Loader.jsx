import React, { useEffect, useState } from "react";
import styled from "styled-components";

const Loader = () => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <StyledWrapper className={fadeOut ? "fade-out" : ""}>
      <div className="loader">
        {[...Array(9)].map((_, i) => (
          <article key={i} style={{ "--rot": i }} className={`sphere sphere${i + 1}`}>
            {[...Array(9)].map((_, j) => (
              <div key={j} className="item" style={{ "--rot-y": j + 1 }} />
            ))}
          </article>
        ))}
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(10, 10, 20, 0.9);
  backdrop-filter: blur(10px);
  z-index: 9999;
  transition: opacity 1s ease, visibility 1s ease;

  &.fade-out {
    opacity: 0;
    visibility: hidden;
  }

  .loader {
    position: relative;
    width: 400px;
    height: 400px;
    animation: girar 8s linear infinite;
    transform-style: preserve-3d;
    perspective: 1000px;

    .sphere,
    .item {
      position: absolute;
      width: 400px;
      height: 400px;
      top: 0;
      left: 0;
      transform-style: preserve-3d;
    }

    .sphere {
      transform: rotate(calc(var(--rot) * 20deg));
    }

    .item {
      border-radius: 50%;
      background: var(--bg);
      transform: rotateY(calc(var(--rot-y) * 40deg));
    }

    /* Different colors for each sphere */
    .sphere1 { --bg: #f008; }
    .sphere2 { --bg: #f0f8; }
    .sphere3 { --bg: #ff08; }
    .sphere4 { --bg: #0f08; }
    .sphere5 { --bg: #0ff8; }
    .sphere6 { --bg: #00f8; }
    .sphere7 { --bg: #dc1ddf88; }
    .sphere8 { --bg: #ffa50088; }
    .sphere9 { --bg: #e5b2ca88; }
  }

  @keyframes girar {
    0% { transform: rotateX(0deg) rotateY(0deg); }
    100% { transform: rotateX(360deg) rotateY(360deg); }
  }
`;

export default Loader;
