import { useForm } from "@inertiajs/react";

export default function CreateProduct() {

    const { data, setData, post } = useForm({
        name: "",
        price: "",
        description: ""
    });

    function submit(e) {
        e.preventDefault();
        post("/product");
    }

    return (
        <div style={{padding:"40px"}}>
            <h1>Upload Product</h1>

            <form onSubmit={submit}>

                <input
                    type="text"
                    placeholder="Product Name"
                    value={data.name}
                    onChange={(e)=>setData("name", e.target.value)}
                />

                <br/><br/>

                <input
                    type="number"
                    placeholder="Price"
                    value={data.price}
                    onChange={(e)=>setData("price", e.target.value)}
                />

                <br/><br/>

                <textarea
                    placeholder="Description"
                    value={data.description}
                    onChange={(e)=>setData("description", e.target.value)}
                />

                <br/><br/>

                <button type="submit">
                    Upload
                </button>

            </form>
        </div>
    );
}