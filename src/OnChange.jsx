import React, {useState} from 'react';
import style from './styles/Style.module.css'

function OnChange() {
    
            const [name, setName] = useState("Guest");
            const [address, setAddr] = useState("N/A");
            const [pMethod, setPMethod] = useState("Unknown");
            const [comment, setComment] = useState("Comment");
            const [purchase, setPurchase] = useState(0);
            const [money, setMoney] = useState(0);

            const [isClicked, setIsClicked] = useState(false);

            const change = money - purchase;

            const customerName = (e) => {
                setName(e.target.value);
            }

            const customerAddr = (e) => {
                setAddr(e.target.value);
            }

            const preferPMethod = (e) => {
                setPMethod(e.target.value);
            }

            const theComment = (e) => {
                setComment(e.target.value);
            }

            const yourMoney = (e) => {
                setMoney(e.target.value);
            }

            const totalPurchase = (e) => {
                setPurchase(e.target.value);
            }
            
            const proceed = () => {
                setIsClicked(true);
            }

            const displayReceipt = <div className="receipt-box">
                <p className="rcpt-design">- - - - - - - - - - - - - - - - - - - - - - - - - - - - -</p>
                <h4 className="header">RECEIPT</h4>
                <p className="rcpt-design">- - - - - - - - - - - - - - - - - - - - - - - - - - - - -</p>
                <p className="rcpt-design"><strong>MGEB'S COMPANY</strong></p>
                <p className="rcpt-design">#12 Triangle, blk 1409 Y Intersection, St. Manuel, R.K Las Vegas, United States</p>
                <p className="rcpt-design">mgeb.company@mgeb.com</p>
                <p className="rcpt-design">Cell #: 89231003</p>
                <p className="rcpt-design">- - - - - - - - - - - - - - - - - - - - - - - - - - - - -</p>
                <ul>
                    <li className="rcpt-items">
                        <p className="rcpt-name">Customer's Name: </p>
                        <p><strong>{name}</strong></p>
                    </li>
                    <li className="rcpt-items">
                        <p className="rcpt-name">Address: </p>
                        <p>{address}</p>
                    </li>
                    <li className="rcpt-items">
                        <p className="rcpt-name">Payment Method: </p>
                        <p>{pMethod}</p>
                    </li>
                    <li className="rcpt-items">
                        <p className="rcpt-name">Comment: </p>
                        <p className='cus'>{comment}</p>
                    </li>
                    <li className="rcpt-items">
                        <p className="rcpt-name">Total Money: </p>
                        <p>₱ {money}</p>
                    </li>
                    <li className="rcpt-items total-pur">
                        <p className="rcpt-name">Total Purchase: </p>
                        <p><strong>₱ {purchase}</strong></p>
                    </li>
                    <li className="rcpt-items">
                        <p className="rcpt-name">Total Change: </p>
                        <p>₱ {change}</p>
                    </li>
                </ul>
                <p className="rcpt-design">- - - - - - - - - - - - - - - - - - - - - - - - - - - - -</p>
            </div>;

    return (
        <div className={style.container}>

            <div className="form-box">
                <h4 className="header">ORDER SUMMARY</h4>
                <p className="note">Note: All the data you provided below will be used for the receipt that will be printed after you successful signed the form and click the <strong>'Proceed'</strong> button.</p>
                <ul className="form">
                    <li className="form-items">
                        <p className="label">Customer's Name: </p>
                        <input type="text" className='c-name' placeholder='Type your name' onChange={customerName}/>
                    </li>
                    <li className="form-items">
                        <p className="label">Address: </p>
                        <textarea className='adr' onChange={customerAddr} placeholder='Type a valid address'></textarea>
                    </li>
                    <li className="form-items">
                        <p className="label">Prefer Payment Method: </p>
                        <select value={pMethod} onChange={preferPMethod} className='p-method'>
                            <option value="Unknown">Select an option</option>
                            <option value="COD"
                            >COD</option>
                            <option value="Pick-Up"
                            >Pick-Up</option>
                            <option value="Bank"
                            >Bank</option>
                            <option value="GCash"
                            >GCash</option>
                            <option value="PayMaya"
                            >PayMaya</option>
                            <option value="Installment"
                            >Installment</option>
                        </select>
                    </li>
                    <li className="form-items">
                        <p className="label">Comment/Note: </p>
                        <textarea name="comment" className='cus-cmmnt' placeholder='Put here any note or request you have for the seller or delivery.' onChange={theComment}></textarea>
                    </li>
                    <li className="form-items">
                        <p className="label">Your Money: </p>
                        <input className='c' type="number" name="money" onChange={yourMoney} placeholder='₱0.00'/>
                    </li>
                    <li className="form-items">
                        <p className="label">Total Purchase Amount: </p>
                        <input className='c' type="number" name="purchaseAmount" onChange={totalPurchase} placeholder='₱0.00'/>
                    </li>
                </ul>
                
                <button onClick={proceed} className="proceed">Proceed</button>
                
            </div>
            
            {isClicked ? displayReceipt : null}

            
        </div>
    )
}

export default OnChange;