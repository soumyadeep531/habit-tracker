import { useState } from 'react';

const IdentityCard = ({ identityStatement, onSave, userId }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [statement, setStatement] = useState(identityStatement);

    const handleSave = () => {
        onSave(statement);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setStatement(identityStatement);
        setIsEditing(false);
    };

    return (
        <div className="bg-[#161616] rounded-2xl p-6 border border-gray-800">
            <p className="text-sm text-gray-400 mb-2 tracking-wide">IDENTITY</p>

            {isEditing ? (
                <div>
                    <textarea
                        value={statement}
                        onChange={(e) => setStatement(e.target.value)}
                        className="w-full bg-[#0f0f0f] text-white text-xl font-semibold tracking-tight 
                     border border-gray-700 rounded-lg p-4 min-h-[100px] 
                     focus:outline-none focus:ring-2 focus:ring-white"
                        placeholder="I am the kind of person who..."
                    />
                    <div className="flex gap-3 mt-4">
                        <button
                            onClick={handleSave}
                            className="px-6 py-2 bg-white text-black font-semibold rounded-lg 
                       hover:bg-gray-200 transition-all"
                        >
                            Save
                        </button>
                        <button
                            onClick={handleCancel}
                            className="px-6 py-2 bg-[#0f0f0f] text-white font-semibold rounded-lg 
                       border border-gray-700 hover:bg-gray-900 transition-all"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <div>
                    <h1 className="text-xl font-semibold tracking-tight leading-relaxed mb-3">
                        "{identityStatement}"
                    </h1>
                    <button
                        onClick={() => setIsEditing(true)}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                        Edit →
                    </button>
                </div>
            )}
        </div>
    );
};

export default IdentityCard;
