import { put } from "../Util/Common";

export default function Profile({ user, setUser, db }) {
    
    const handleInputChange = (field, value) => {
        setUser({ ...user, [field]: value });
        put(db, 'userData', { id: 1, ...user, [field]: value });
    };

    return (
        <>
            <h2>Profile</h2>
            <div className="form-row">
                <input type="text" id="fname" name="fname" value={user.name} onChange={e => handleInputChange('name', e.target.value)} placeholder="Name" className="col-6 form-input"></input>
                <input type="text" id="email" name="email" value={user.email} placeholder="Email" onChange={e => handleInputChange('email', e.target.value)} className="col-6 form-input" />
            </div>
        </>
    );
}
