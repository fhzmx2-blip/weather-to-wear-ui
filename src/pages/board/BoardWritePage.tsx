import {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { writeBoard } from '../../api/boardApi'
import useAuthStore from '../../stores/authStore'

function BoardWritePage() {
    const navigate = useNavigate()

    const isLoggedIn = useAuthStore((state) => state.isLoggedIn)

    useEffect(() => {
        if (!isLoggedIn) {
            alert('로그인이 필요한 서비스입니다.')
            navigate('/login')
        }
    }, [isLoggedIn, navigate])

    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [file, setFile] = useState<File | undefined>()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!title.trim() || !content.trim()) {
            alert('제목과 내용을 입력해 주세요.')
            return
        }

        try {
            await writeBoard(title, content, file)
            alert('게시글이 등록되었습니다.')
            navigate('/board')
        } catch (error) {
            console.error('게시글 작성에 실패했습니다.', error)
            alert('게시글 작성에 실패했습니다.')
        }
    }

    return (
        <div className="content-box">
            <h2 className="section-title">게시글 작성</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="제목을 입력하세요."
                    />
                </div>

                <div>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="내용을 입력하세요."
                        rows={10}
                    />
                </div>

                <div>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                            setFile(e.target.files?.[0])
                        }
                    />
                </div>
                <p className="small-text">8MB 이하의 이미지 파일만 등록해주세요</p>

                <div>
                    <button type="submit">등록</button>
                    <button
                        type="button"
                        onClick={() => navigate('/board')}
                    >
                        취소
                    </button>
                </div>
            </form>
        </div>
    )
}

export default BoardWritePage