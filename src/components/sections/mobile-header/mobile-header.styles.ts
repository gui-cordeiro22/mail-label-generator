// Dependencies
import styled from "styled-components";

// Styles
import { theme } from "@/styles/theme";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  background-color: ${theme.palette.colors.white};
  box-shadow: 5px 5px 30px 1px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 1;
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  padding: 8px 24px;
  width: 100%;
  margin: 0 auto;

  @media (min-width: 768px) {
    max-width: 677px;
  }

  @media (min-width: 1024px) {
    max-width: 972px;
  }

  @media (min-width: 1366px) {
    max-width: 1226px;
  }

  @media (min-width: 1920px) {
    max-width: 1440px;
  }

  .pdg-logo {
    width: 90px;
  }
`;

export const NavigationLinksCompositionsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: ${theme.system.space["xs"]};
`;
