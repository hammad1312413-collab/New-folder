const Card = (name) => {
    return (
        <>

            <div className="card">
                <img src={name.img} alt="img" />
                <h1>
                    TikTok. {name.user}
                </h1>
                <p>
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Asperiores adipisci reprehenderit, quae nobis molestiae, vitae porro laudantium labore at aliquid sunt? Rerum dolores debitis quas illo, aspernatur officia tempora neque!
                </p>
                <button>view profile</button>
            </div>

        </>
    )
}

export default Card