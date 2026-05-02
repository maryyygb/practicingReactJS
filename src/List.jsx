import PropTypes from "prop-types";

function List({ name = "Unknown"}) { // The { name = "Unknown"} is the new defaultProps for the new version and do not do props.name instead just the name without the props.

    const Employees = [ {id: 1, name: "Mary Basilio", position: "Software Engineer"},
                        {id: 2, name: "Reyna Herera", position: "Customer Support"},
                        {id: 3, name: "Gabriel Tuniega", position: "Head Manager"},
                        {id: 4, name: "Ram Harake", position: "IT Support"} ];

    // OTHER WAY TO ORGANIZE OR CREATE NEW ARRAY OF THE EXISTING ARRAY DEPENDING OF THE NEED
    // Employees.sort((a, b) => a.name.localeCompare(b.name)); // This is the correct Order from A-Z
    // Employees.sort((a, b) => b.name.localeCompare(a.name)); // This is the reverse Order from Z-A
    // Employees.sort((a, b) => a.id.localeCompare(b.id)); // This is to sort by the ID
    Employees.sort((a, b) => a.position.localeCompare(b.position)); // This is to sort by the Position


    // Initializing the list to display all of them one by one
    const employeesList = Employees.map(employee => <li key={employee.id} className="emp">No. {employee.id}: {employee.name} is <b>{employee.position}</b></li> )

    // CHecking if the props.name is a match to any of the employees.name and then return the employees.position
    const activeEmp = Employees.find(emp => name === emp.name)

    // A variable container for the conditional statement
    const checkingEmployee = activeEmp ? <li>{activeEmp.name} - {activeEmp.position}</li> : <p>There is no {name} working here.</p>

    return(
        <div className="container">
            <h2>List of Employees</h2>
            <ul>{employeesList}</ul>

            <h2>Active Employee</h2>
            <ol>{checkingEmployee}</ol>

        </div>
    )
}

List.propTypes = {
    name: PropTypes.string
}

export default List;