// Dependencies
import styled from "styled-components";

export const ScreenContentWrapper = styled.div`
  display: block;

  @media print {
    display: none !important;
  }
`;

export const PrintContentWrapper = styled.div`
  display: none;

  @media print {
    display: block;
    visibility: visible;
  }
`;
