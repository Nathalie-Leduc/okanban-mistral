import { form } from "../store/form.svelte";

/**
 * Ouvre un modal <dialog> par son ID
 * @param {string} modalId - L'ID du modal
 */
export const openModal = (modalId) => {
  form.error = "";
  const modal = document.getElementById(modalId);
  
  // 🆕 Vérification du type
  if (modal instanceof HTMLDialogElement) {
    modal.showModal();
  } else {
    console.error(`Modal with id "${modalId}" not found or not a dialog element`);
  }
};

/**
 * Ferme un modal <dialog> par son ID
 * @param {string} modalId - L'ID du modal
 */
export const closeModal = (modalId) => {
  const modal = document.getElementById(modalId);
  
  // 🆕 Vérification du type
  if (modal instanceof HTMLDialogElement) {
    modal.close();
  } else {
    console.error(`Modal with id "${modalId}" not found or not a dialog element`);
  }
};