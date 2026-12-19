import { ModalTypes } from "@/types/modalTypes";
import { create } from "zustand";

const BODY_SCROLL_LOCK_CLASS = "modal-open";

type ModalStore = {
  isModalOpen: boolean;
  modalType: ModalTypes | null;
  openModal: (type: ModalTypes) => void;
  closeModal: () => void;
};

export const useModalStore = create<ModalStore>((set) => ({
  isModalOpen: false,
  modalType: null,
  openModal: (type) => {
    document.body.classList.add(BODY_SCROLL_LOCK_CLASS);
    set({
      isModalOpen: true,
      modalType: type,
    });
  },
  closeModal: () => {
    document.body.classList.remove(BODY_SCROLL_LOCK_CLASS);
    set(() => ({
      isModalOpen: false,
      modalType: null,
    }));
  },
}));
