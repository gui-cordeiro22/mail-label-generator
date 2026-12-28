// Dependencies
import { FunctionComponent } from "react";

// Styles
import {
  Container,
  ContentWrapper,
  NavigationLinksCompositionsWrapper,
} from "./mobile-header.styles";

// Types
import { MobileHeaderProps } from "./mobile-header.types";

export const MobileHeader: FunctionComponent<MobileHeaderProps> = ({
  logoElement,
  navigationLinksCompositions,
}) => {
  return (
    <Container>
      <ContentWrapper>
        {logoElement}

        <NavigationLinksCompositionsWrapper>
          {navigationLinksCompositions}
        </NavigationLinksCompositionsWrapper>
      </ContentWrapper>
    </Container>
  );
};
