import React, { useState } from 'react';

import useOracles from '../../../../hooks/useOracles';
import TextField from "../../../../components/textField";
import Button from '../../../../components/button';

import "./index.scss"

const CreatePanel = () => {
    const { createOracle } = useOracles();

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');

    const handleCreate = async () => {
        console.log("000")
        if (!name || !description) {
            alert("something is empty.");
            return;
        }
        try {
            console.log({ name })
            await createOracle({ name, description, price });

        } catch (err) {
            console.log(err);
        }

    };

    return (
        <div className='create-oracle'>
            <h1 className="title">New Oracle</h1>
            <TextField
                value={name}
                onChange={(e) => setName(e.target.value)}
                label={"Name:"}
                type={"text"}
                tagType={"input"}
            />
            <TextField
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                label={"Description:"}
                type={"text"}
                tagType={"textarea"}
            />
            <TextField
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                label={"Price:"}
                type={"number"}
                tagType={"input"}
            />
            <Button onClick={handleCreate} value={"Create"} />
        </div>
    );
};

export default CreatePanel;