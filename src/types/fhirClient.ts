 export type fhirPatientEntry = {
    fullUrl: string,
    resource: {
        resourceType: "Patient",
        id: number,
        meta: {
            versionId: string,
            lastUpdated: Date,
            source: string
        },
        text: {
            status: string,
            div: string
        }
    },
    search: {
        mode: "match"
    }
}