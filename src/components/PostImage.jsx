import {useEffect, useRef} from 'react'

function PostImage({image, alt}) {
    const imageRef = useRef(null)
    useEffect(() => {
        if (!image) {
            return
        }

        const imageUrl = URL.createObjectURL(image)
        imageRef.current.src = imageUrl

        return () => URL.revokeObjectURL(imageUrl)
    }, [image])

    if (!image) {
        return null
    }

    return (
        <img
            ref={imageRef}
            alt={alt}
            width={200}
        />
    )
}

export default PostImage