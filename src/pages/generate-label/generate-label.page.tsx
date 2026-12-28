// Dependencies
import { FunctionComponent, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";

// Components
import { MailLabelLayout } from "@/components/layout/mail-label";
import { Icon } from "@/components/elements/icon";

// Stores
import { useCreateCustomerStores } from "../create-customer-page/create-customers.stores";

// Utils
import { mailLabelData } from "@/components/layout/mail-label/mail-label.data";

export const GenerateLabel: FunctionComponent = () => {
  const hasPrinted = useRef(false);
  const { id } = useParams();

  const isLoading = useCreateCustomerStores(
    (state) => state.customerData.isLoading,
  );

  const fetchCustomerById = useCreateCustomerStores(
    (state) => state.fetchCustomerById,
  );

  const customersData = useCreateCustomerStores(
    (state) => state.customerData.data,
  );

  useEffect(() => {
    hasPrinted.current = false;

    if (id) {
      fetchCustomerById(Number(id));
    }
  }, [id, fetchCustomerById]);

  useEffect(() => {
    const customerId = Number(id);

    if (
      !isLoading &&
      customersData &&
      customersData.id === customerId &&
      !hasPrinted.current
    ) {
      hasPrinted.current = true;

      requestAnimationFrame(() => {
        window.print();
      });
    }
  }, [id, isLoading, customersData]);
  return (
    <MailLabelLayout
      nameLabel={mailLabelData.labels.name}
      addressLabel={mailLabelData.labels.address}
      neighborhoodLabel={mailLabelData.labels.neigborhood}
      cepLabel={mailLabelData.labels.cep}
      cityLabel={mailLabelData.labels.city}
      customerName={customersData?.name}
      customerAddress={customersData?.address}
      customerNeighborhood={customersData?.neighborhood}
      customerCep={customersData?.cep}
      customerCity={customersData?.city}
      customerUf={customersData?.uf}
      senderName={mailLabelData.senderInformations.senderName}
      senderAddress={mailLabelData.senderInformations.senderAddress}
      senderNeighborhood={mailLabelData.senderInformations.senderneighborhood}
      senderCep={mailLabelData.senderInformations.senderCep}
      senderCity={mailLabelData.senderInformations.senderCity}
      senderUf={mailLabelData.senderInformations.senderUf}
      customerSectionIcon={<Icon variant="truck" color="gray500" size={40} />}
      senderSectionIcon={
        <Icon variant="closedPackage" color="gray500" size={40} />
      }
      scissorIconElement={
        <Icon variant="scissorsIcon" color="gray300" size={24} />
      }
    />

  // <div>Gerar etiqueta {id} </div>
  );
};
