const Rightpagecard = (props) => {
  return (
    <div className="relative h-full w-80 rounded-4xl overflow-hidden shrink-0 ">

      <img
        src={props.img}
        alt=""
        className="h-full w-full object-cover "
      />

      <div className="absolute left-0 top-0 h-full w-full flex flex-col justify-between p-8">

        <h4 className="bg-white text-2xl rounded-full h-10 w-10 flex justify-center item-center">
          {props.num}
        </h4>

        <div >
          <p className="text-xl leading-relaxed text-white mb-10" >
            {props.para}
          </p>

          <div className="flex justify-between">
            <button className="rounded-full bg-blue-500 px-8 py-2 text-white font-medium">
              Satisfied
            </button>

            <button className="rounded-full bg-blue-500 px-3 py-2 text-white font-medium">
              <i className="ri-arrow-right-long-line text-xl"></i>
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Rightpagecard