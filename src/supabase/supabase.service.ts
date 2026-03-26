import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
    private client: ReturnType<typeof createClient>;
    private readonly bucket: string;

    constructor(private readonly configService: ConfigService) {
        const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
        const supabaseKey = this.configService.get<string>('SUPABASE_KEY');
        this.bucket = this.configService.get<string>('SUPABASE_BUCKET') ?? 'videos';

        if (!supabaseUrl || !supabaseKey) {
            throw new Error('SUPABASE_URL or SUPABASE_KEY is not defined');
        }

        this.client = createClient(supabaseUrl, supabaseKey);
    }

    async createSignedUploadUrl(path: string) {
        const { data: bucketData, error: bucketError } = await this.client.storage.getBucket(this.bucket);
        if (bucketError || !bucketData) {
            throw new Error(`Supabase bucket "${this.bucket}" does not exist`);
        }

        const { data, error } = await this.client.storage
            .from(this.bucket)
            .createSignedUploadUrl(path);

        if (error) {
            throw new Error(error.message);
        }

        return data.signedUrl;
    }

    getPublicUrl(path: string) {
        const {data} = this.client.storage.from(this.bucket).getPublicUrl(path);

        return data.publicUrl;
    }
}
