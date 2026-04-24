export const useProGate = (feature?: string) => {
  const isPro = localStorage.getItem('inarii_plan') === 'pro';
  const isAdmin = localStorage.getItem('inarii_admin') === 'true';
  return isPro || isAdmin;
};
