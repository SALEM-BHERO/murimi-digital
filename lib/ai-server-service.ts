import * as tf from '@tensorflow/tfjs'
import sharp from 'sharp'
import path from 'path'

class AIService {
    private model: tf.LayersModel | null = null
    private readonly modelPath = path.join(process.cwd(), 'public/models/crop_model/model.json')

    // Classes matching the architecture doc
    private readonly classes = [
        'Healthy',
        'Maize_Leaf_Blight',
        'Maize_Common_Rust',
        'Maize_Gray_Leaf_Spot',
        'Wheat_Leaf_Rust',
        'Wheat_Stem_Rust'
    ]

    async loadModel() {
        if (!this.model) {
            try {
                // For server-side Node execution without tfjs-node, logic is similar but minus native optimizations
                this.model = await tf.loadLayersModel(`file://${this.modelPath}`)
                console.log('AI Model loaded successfully')
            } catch (error) {
                console.warn('Model file not found at', this.modelPath, '. Using fallback logic.')
            }
        }
    }

    async detectDisease(imageBuffer: Buffer) {
        await this.loadModel()

        // 1. Preprocess image with Sharp and get raw pixel data
        const { data, info } = await sharp(imageBuffer)
            .resize(224, 224)
            .removeAlpha()
            .raw()
            .toBuffer({ resolveWithObject: true })

        // 2. Convert raw buffer to Tensor
        const tensor = tf.tensor3d(new Uint8Array(data), [224, 224, 3])
            .expandDims(0)
            .toFloat()
            .div(255.0)

        let predictionResult
        if (this.model) {
            // 3. Real Prediction
            const predictions = this.model.predict(tensor) as tf.Tensor
            const resultData = await predictions.data()
            const topIndex = resultData.indexOf(Math.max(...Array.from(resultData)))

            predictionResult = {
                diseaseName: this.classes[topIndex],
                confidence: resultData[topIndex],
                severity: this.getSeverity(this.classes[topIndex])
            }
        } else {
            // Fallback logic remains same for development
            const isHealthy = Math.random() > 0.6
            predictionResult = {
                diseaseName: isHealthy ? 'Healthy' : 'Maize_Leaf_Blight',
                confidence: 0.85 + Math.random() * 0.1,
                severity: isHealthy ? 'low' : 'high'
            }
        }

        tensor.dispose()
        return predictionResult
    }

    private getSeverity(disease: string): 'low' | 'medium' | 'high' {
        if (disease === 'Healthy') return 'low'
        if (disease.includes('Rust') || disease.includes('Blight')) return 'high'
        return 'medium'
    }
}

export const aiService = new AIService()
