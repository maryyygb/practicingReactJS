import PropTypes from "prop-types";

function Veggies({items = []}) {

    const veg = items;

    const vegetables = veg.map(veggies => <li key={veggies.id}>{veggies.name}</li> )

    return(
        <div>
            <h2>List of Vegetables</h2>
            <ul>{vegetables}</ul>
        </div>
        
    )
}

Veggies.propTypes = {
    items: PropTypes.arrayOf(PropTypes.shape({id: PropTypes.number, name: PropTypes.string, price: PropTypes.number}))
}

export default Veggies;