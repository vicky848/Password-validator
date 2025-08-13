// Write your code here
import {useState} from 'react'

import {
  MainContainer,
  MyContainer,
  PasswordHeading,
  InputConatiner,
  PasswordInput,
  PasswordText,
  ErrorMessage,
} from './styledComponents'

const PasswordValidator = () => {
  const [password, setPassword] = useState('')
  const [errorItem, setErrorItem] = useState(true)

  const onChangePassword = event => {
    const newPassword = event.target.value
    setPassword(newPassword)
    setErrorItem(newPassword.length < 8)
  }

  return (
    <MainContainer>
      <MyContainer>
        <PasswordHeading>Password Validator</PasswordHeading>
        <PasswordText>
          Check how strong and secure is your password
        </PasswordText>

        <InputConatiner>
          <PasswordInput
            type="password"
            value={password}
            onChange={onChangePassword}
          />
        </InputConatiner>
        {errorItem && (
          <ErrorMessage>
            Your password must be at least 8 characters
          </ErrorMessage>
        )}
      </MyContainer>
    </MainContainer>
  )
}

export default PasswordValidator
