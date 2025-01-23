import React, { useState } from "react";

import useOracles from "../../../../hooks/useOracles";
import TextField from "../../../../components/textField";
import { Button } from "../../../../../components/ui/button";
import { Textarea } from "../../../../../components/ui/textarea";
import { Input } from "../../../../../components/ui/input";
import phronEyeSrc from "../../../../../assets/phron-eye.png";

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
    <div className="bg-white w-full p-6 rounded-[25px] space-y-4 max-w-md mx-auto">
      <div className="grid place-content-center rounded-xl mx-auto w-14 h-14 bg-gradient-to-br from-[#8b8ede] to-[#e4adf0]">
        <img
          src={phronEyeSrc}
          alt="phronai logo"
          width={20}
          height={20}
          className="object-contain"
        />
      </div>
      <h1 className="text-center text-xl font-bold">New Oracle</h1>
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={"Name:"}
        className="placeholder:text-black/20 rounded-full"
      />
      <Textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder={"Description:"}
        className="placeholder:text-black/20 rounded-[20px] min-h-[100px]"
      />
      <Input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder={"Price:"}
        className="placeholder:text-black/20 rounded-full"
      />
      <Button onClick={handleCreate} className="w-full rounded-full">
        Create
      </Button>
    </div>
  );
};

export default CreatePanel;
