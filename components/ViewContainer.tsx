
import React from 'react';

interface ViewContainerProps {
    title: string;
    icon: string;
    actionButton?: React.ReactNode;
    children: React.ReactNode;
    bgColor?: string;
    textColor?: string;
    borderColor?: string;
}

const ViewContainer: React.FC<ViewContainerProps> = ({ title, icon, actionButton, children, bgColor = "bg-black", textColor = "text-white", borderColor = "border-gray-800" }) => {
    return (
        <div className={`${bgColor} p-4 sm:p-6 mb-6 animate-fadeIn rounded-xl mx-2 mt-2 shadow-lg transition-colors duration-500`}>
            <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pb-4 border-b-2 ${borderColor}`}>
                <h2 className={`text-2xl font-bold ${textColor} flex items-center gap-3`}>
                    <i className={icon}></i>
                    {title}
                </h2>
                {actionButton && <div className="mt-3 sm:mt-0">{actionButton}</div>}
            </div>
            {children}
        </div>
    );
};

export default ViewContainer;

