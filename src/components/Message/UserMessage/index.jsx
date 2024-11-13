const UserMessage = ({ message }) => {
  return (
    // ml-[50px]
    <div className="flex justify-start mb-8 w-full">
      <div className={`dark:bg-custom-black bg-[#F0F2F5] px-5 py-3 ${message?.length < 100 ? "rounded-full" : "rounded-2xl"}`}>
        <pre className="whitespace-pre-wrap font-choose custom-text-white">{message}</pre>
      </div>
    </div>
  );
};

export default UserMessage;