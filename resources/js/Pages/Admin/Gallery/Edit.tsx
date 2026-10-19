import GalleryForm from './Create'

type Props = Parameters<typeof GalleryForm>[0]

export default function GalleryEdit(props: Props) {
    return <GalleryForm {...props} />
}


