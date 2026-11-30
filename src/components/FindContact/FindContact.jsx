export const FindForm = ({handle, valFiltr}) =>{
    return (
        <>
        
        <h3>Find contacts by name </h3>

                        <input 
                        type="text"
                        name="filter"
                        onChange={handle}
                        value={valFiltr}
                        />
                        
        </>             
    )

}