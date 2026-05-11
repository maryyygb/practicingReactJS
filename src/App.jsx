import Button from './Button.jsx';
import Props from './Props.jsx';
import UserGreeting from './UserGreeting.jsx';
import List from './List.jsx';
import Veggies from './Veggies.jsx';
import UseState from './UseState.jsx';
import OnChange from './OnChange.jsx';
import UpdateObjState from './UpdateObjState.jsx';
import UpdateArrState from './UpdateArrState.jsx';
import UpdateArrObj from './UpdateArrObj.jsx';
import UseEffect from './UseEffect.jsx';
import ToDoList from './SmallProjects/ToDoList.jsx';
import DigitalClock from './SmallProjects/DigitalClock.jsx';
import CompA from './InnerComponents/CompA.jsx';
import UseRef from './UseRef.jsx';
import StopWatch from './SmallProjects/StopWatch.jsx';
import ToDoListVer1 from './SmallProjects/ToDoListVer1.jsx';

function App() {

  const veggies = [{id: 1, name: "Eggplant", price: 120.34},
                    {id: 2, name: "Squash", price: 78.50},
                    {id: 3, name: "Bitter gourd", price: 90},
                    {id: 4, name: "Cabbage", price: 100},
                    {id: 5, name: "Black Giant Pepper", price: 300}
                  ];

  return (
    <>
    {/* This is a practice code for reviewing react */}
    <ToDoListVer1/>

        <DigitalClock />

        <StopWatch/>

        <UseRef/>

        <CompA/>
        <ToDoList />
        <UseEffect />

        {/* THis is PROP-TYPES
        
        <Props name="Mary Grace Basilio" age={23} isStudent={false}/>
        <Props name="Iresh Basilio" age={20} isStudent={true}/>
        <Props name="Zander Joshua Basilio" age={17} isStudent={true}/>
        <Props /> */}

        {/*   IF ELSE CONDITIONS - 
         <UserGreeting  isLoggedIn={true} username="maryyy_gb"/>
        <UserGreeting /> */}

      {/* USING ARRAY - RENDER ARRAY LIST (ALso using the new version of DefaultProp)
      
      <List name="Mary Basilio"/>
      <List />

      <Veggies items={veggies}/>
      <Veggies items={veggies}/> */}
      
      <Button name="Mary"/>

      <UseState />

      <OnChange />

        {/* Instead of manually creating useState variable, for objects use this example instead. */}
      <UpdateObjState />

      {/* Updating an Array using onChange and useState */}
      <UpdateArrState/>

      {/* Updating Array in Object and useState */}
      <UpdateArrObj/>
    </>
  )
}

export default App
