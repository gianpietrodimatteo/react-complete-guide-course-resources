// we're passing 2 jsxes here. The children are just the children, alright, but then for the second one we can just use new props
// holy shit thi sButtonsContainer works!
export default function Tabs({ children, buttons, ButtonsContainer = "menu" }) {
  // const ButtonsContainer = buttonsContainer;
  return (
    <>
      <ButtonsContainer>{buttons}</ButtonsContainer>
      {children}
    </>
  );
}
