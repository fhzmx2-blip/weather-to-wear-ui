import { useState } from 'react'
import { login } from '../../api/memberApi'
import useAuthStore from '../../stores/authStore'
import { Link, useNavigate } from 'react-router-dom'

function LoginPage() {
    const [memberId, setMemberId] = useState('')
    const [password, setPassword] = useState('')

    const navigate = useNavigate()

    const loginToStore = useAuthStore((state) => state.login)


    const handleLogin = async () => {
        try {
            const response = await login({
                member_id: memberId,
                password: password,
            })

            loginToStore(
                response.accessToken,
                response.member_id,
                response.nickname,
                response.region_code
            )

            console.log(
                '로그인 응답 accessToken 존재:',
                !!response.accessToken
            )
            console.log(
                '로그인 응답 accessToken 길이:',
                response.accessToken?.length
            )
            console.log(
                '로그인 응답 member_id:',
                response.member_id
            )

            console.log(
                'Zustand accessToken 존재:',
                !!useAuthStore.getState().accessToken
            )
            console.log(
                'Zustand accessToken 길이:',
                useAuthStore.getState().accessToken?.length
            )
            console.log(
                'Zustand memberId:',
                useAuthStore.getState().memberId
            )

            navigate('/')
        } catch (error) {
            alert('로그인에 실패했습니다.')
            console.error(error)
        }
    }


    return (

        <form
            onSubmit={(e) => {
                e.preventDefault()
                handleLogin()
            }}
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
            }}
        >
            <h2 className="section-title"
                style={{alignSelf: 'center',
                        marginTop: '20px',
                        marginBottom: '0px'}}
            >로그인</h2>

            <input
                className="input-field"
                type="text"
                placeholder="아이디"
                value={memberId}
                style={{
                    width: '200px',
                    alignSelf: 'center',
                    marginTop: '8px',
                }}
                onChange={(e) => setMemberId(e.target.value)}
            />

            <input
                className="input-field"
                type="password"
                placeholder="비밀번호"
                value={password}
                style={{
                    width: '200px',
                    alignSelf: 'center'
                }}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                className="button"
                type="submit"
                style={{
                    width: '200px',
                    alignSelf: 'center',
                    marginTop: '8px',
                }}
            >
                로그인
            </button>

            <p className="small-text" style={{ textAlign: 'center', margin: '4px 0 20px' }}>
                <Link to="/signup">회원가입</Link>
            </p>


        </form>
    )
}



export default LoginPage