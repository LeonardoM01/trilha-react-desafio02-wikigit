import React from "react";

const ItemRepo = ({ repo, handleRemoveRepo }) => {
    const handleRemove = (repoId) => {
      handleRemoveRepo(repoId);
    };

  return (
    <div className="border-b border-gray-200 py-4">
      <h3 className="text-lg font-semibold">{repo.name}</h3>
      <p className="text-gray-600">{repo.full_name}</p>
      <p className="text-gray-600">{repo.description}</p>
      <a href={repo.html_url} className="text-blue-600 hover:underline">
        Ver no GitHub
      </a><br />
      <button className="text-red-600 hover:underline" onClick={() => handleRemove(repo.id)}>
        Remover
      </button>
      <hr />
    </div>
  );
};

export default ItemRepo;
