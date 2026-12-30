"use client";

import { useState } from "react";
import { toast } from "sonner";

import type {
  CollectionIntegrationType,
  MerchantBillerInput,
} from "@/types/collection-integration";
import BillerSelect from "@/components/billers/biller-select";

export function useMerchantBiller() {
  const [integration, setIntegration] =
    useState<CollectionIntegrationType>("REMITA");
  const [billerName, setBillerName] = useState("");
  const [billerId, setBillerId] = useState("");
  const [billerError, setBillerError] = useState<string | null>(null);

  const isDirect = integration === "DIRECT";
  const billerReady = Boolean(
    billerId.trim() && (!isDirect || billerName.trim()),
  );

  function validateBiller(): MerchantBillerInput | null {
    if (!billerReady) {
      const message = isDirect
        ? "Enter both the Biller ID and Biller Name."
        : "Please select a biller";
      setBillerError(message);
      toast.error(message);
      return null;
    }

    return isDirect
      ? {
          collection_integration_type: "DIRECT",
          biller_id: billerId.trim(),
          biller_name: billerName.trim(),
        }
      : { collection_integration_type: "REMITA", biller_id: billerId };
  }

  return {
    billerReady,
    validateBiller,
    fields: {
      integration, setIntegration, billerId, setBillerId,
      billerName, setBillerName, billerError, setBillerError,
    },
  };
}

type Props = ReturnType<typeof useMerchantBiller>["fields"] & {
  loading: boolean;
};

export function MerchantBillerFields({
  integration, setIntegration, billerId, setBillerId,
  billerName, setBillerName, billerError, setBillerError, loading,
}: Props) {
  const isDirect = integration === "DIRECT";

  return (
    <>
      <div className="md:col-span-2">
        <label
          htmlFor="collection_integration_type"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Collection Integration Type
        </label>
        <select
          id="collection_integration_type"
          name="collection_integration_type"
          value={integration}
          required
          disabled={loading}
          onChange={(event) => {
            setIntegration(event.target.value as CollectionIntegrationType);
            setBillerId("");
            setBillerName("");
            setBillerError(null);
          }}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
        >
          <option value="REMITA">REMITA</option>
          <option value="DIRECT">DIRECT</option>
        </select>
        <p className="mt-2 text-sm text-slate-500">
          {isDirect
            ? "Enter the Biller ID and Biller Name supplied by the merchant."
            : "Select a biller from the Remita catalogue."}
        </p>
      </div>

      {isDirect ? (
        <>
          <div>
            <label htmlFor="biller_id" className="mb-2 block text-sm font-semibold text-slate-700">
              Biller ID
            </label>
            <input
              id="biller_id"
              name="biller_id"
              required
              disabled={loading}
              maxLength={100}
              value={billerId}
              onChange={(event) => setBillerId(event.target.value)}
              placeholder="Enter biller ID"
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            />
          </div>
          <div>
            <label htmlFor="biller_name" className="mb-2 block text-sm font-semibold text-slate-700">
              Biller Name
            </label>
            <input
              id="biller_name"
              name="biller_name"
              required
              disabled={loading}
              maxLength={255}
              value={billerName}
              onChange={(event) => setBillerName(event.target.value)}
              placeholder="Enter biller name"
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            />
          </div>
        </>
      ) : (
        <div className="md:col-span-2">
          <BillerSelect
            value={billerId}
            onValueChange={(value) => {
              setBillerId(value);
              if (value) setBillerError(null);
            }}
            required
            disabled={loading}
            error={billerError || undefined}
            authContext="bank"
          />
        </div>
      )}
    </>
  );
}
