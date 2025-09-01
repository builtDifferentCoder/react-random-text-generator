import React from 'react';

const Text = ({text}) => {
    return (
        <div className="border border-gray-200 mt-6 w-full min-h-[120px] rounded-lg p-10 ">
            {text}
        </div>
    );
};

export default Text;