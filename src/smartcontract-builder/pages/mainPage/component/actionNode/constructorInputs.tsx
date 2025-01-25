import { Input } from "@mui/material";

const ConstructorInputs = ({ constructorInfo, onInputChange }) => {
    return (
        <div className="constructor-inputs">
            {
                constructorInfo.map((item, index) => (
                    <div className="each-input" key={index}>
                        <span>{item.name}</span>
                        <Input
                            className="input"
                            key={index}
                            placeholder={`input ${item.type} info`}
                            onChange={(e) => onInputChange(index, e.target.value)}
                        />
                    </div>
                ))
            }
        </div>
    );
};

export default ConstructorInputs;
