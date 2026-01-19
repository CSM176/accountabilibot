const page = async ({ params }: { params: Promise<{ id: string }>}) => {
    const { id } = await params;
    return (
        <div>Showing details for User #{id}</div>
    )
}

export default page