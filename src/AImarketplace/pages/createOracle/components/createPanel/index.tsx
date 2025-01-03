import React, { useState } from "react";

import useOracles from "../../../../hooks/useOracles";
import TextField from "../../../../components/textField";
import { Button } from "../../../../../components/ui/button";
import { Textarea } from "../../../../../components/ui/textarea";
import { Input } from "../../../../../components/ui/input";

import "./index.scss";

const CreatePanel = () => {
  const { createOracle } = useOracles();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const handleCreate = async () => {
    console.log("000");
    if (!name || !description) {
      alert("something is empty.");
      return;
    }
    try {
      console.log({ name });
      await createOracle({ name, description, price });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="glassy-background w-full p-6 rounded-lg space-y-4 max-w-md mx-auto">
      <h1 className="">New Oracle</h1>
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={"Name:"}
        className="placeholder:text-black/20"
      />
      <Textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder={"Description:"}
        className="placeholder:text-black/20"
      />
      <Input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder={"Price:"}
        className="placeholder:text-black/20"
      />
      <Button onClick={handleCreate} className="w-full">
        Create
      </Button>
    </div>
  );
};

export default CreatePanel;
