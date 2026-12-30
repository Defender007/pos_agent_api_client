export type CollectionIntegrationType = "REMITA" | "DIRECT";

export type MerchantBillerInput =
  | {
      collection_integration_type: "REMITA";
      biller_id: string;
      biller_name?: never;
    }
  | {
      collection_integration_type: "DIRECT";
      biller_id: string;
      biller_name: string;
    };
