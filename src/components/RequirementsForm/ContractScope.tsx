"use client";

import { useFormContext } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "../ui/form";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

const scopes = [
  { id: "defi", label: "DeFi" },
  { id: "escrow", label: "Escrow" },
  { id: "voting", label: "Voting" },
  { id: "staking", label: "Staking" },
  { id: "minting", label: "Minting" },
  { id: "airdrop", label: "Airdrop" },
];

export default function ContractScope() {
  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      name="contractScope"
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel>Select contract scope:</FormLabel>
          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              defaultValue={field.value}
              className="flex flex-col space-y-1"
            >
              {scopes.map((scope) => (
                <FormItem
                  className="flex items-center space-x-3 space-y-0"
                  key={scope.id}
                >
                  <FormControl>
                    <RadioGroupItem value={scope.id} />
                  </FormControl>
                  <FormLabel className="font-normal">{scope.label}</FormLabel>
                </FormItem>
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
