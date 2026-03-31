import { useEffect, useState } from "react";
import Select from "react-select";

const ReactSelect = ({ arrayData, selectedData, setSelectedData, defaultValues }) => {
    const [options, setOption] = useState([]);

    useEffect(() => {
        const data = arrayData?.map((item) => ({
            value: item.id,
            label: item.name,
        }));
        setOption(data);
        if (!selectedData) {
            const selectedOption = data?.find(fl => fl.label == defaultValues || fl.value == defaultValues);
            if (selectedOption) {
                setSelectedData(selectedOption);
            }
        }
    }, [arrayData, defaultValues, selectedData, setSelectedData]);

    return (
        <Select
            value={selectedData}
            onChange={setSelectedData}
            options={options}
            maxMenuHeight={1050}
        />
    );
};

export default ReactSelect;