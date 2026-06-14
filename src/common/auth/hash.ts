import * as bcrypt from 'bcrypt';

export const Hash = async(plainText: string, saltRounds: number = Number(process.env.SALT_ROUNDS)): Promise<string> => {
    return await bcrypt.hashSync(plainText, saltRounds)

}

export const CompareHash = async(plainText: string, hashed: string): Promise<boolean> => {
    return await bcrypt.compareSync(plainText, hashed)
}