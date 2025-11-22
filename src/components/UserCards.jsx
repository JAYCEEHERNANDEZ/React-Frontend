const UserCards = ({users}) => {
    return (
        <>
        <section>
                {users.map((user, index) => (
                    <div className='p-5 bg-black text-white m-4 rounded-lg shadow-black shadow-lg' key={index} >
                        <h5>Name: {user.name}</h5>
                        <h5>Email: {user.email}</h5>
                        <h6>Password: {user.password}</h6>
                    </div>
                ))}
        </section>
        </>
    );
}

export default UserCards;
