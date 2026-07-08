using System;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Collections.Generic;

namespace MinecraftCorrupter;

public class CorrupterLogic
{
    private Random _random = new Random();

    public void CorruptJar(string sourceJar, string targetJar, int intensity, bool isBurst, Action<int> progressCallback)
    {
        if (File.Exists(targetJar)) File.Delete(targetJar);

        using (var sourceArchive = ZipFile.OpenRead(sourceJar))
        using (var targetArchive = ZipFile.Open(targetJar, ZipArchiveMode.Create))
        {
            int totalEntries = sourceArchive.Entries.Count;
            int currentEntry = 0;

            foreach (var entry in sourceArchive.Entries)
            {
                currentEntry++;
                progressCallback?.Invoke((currentEntry * 100) / totalEntries);

                var newEntry = targetArchive.CreateEntry(entry.FullName);

                using (var sourceStream = entry.Open())
                using (var targetStream = newEntry.Open())
                {
                    if (entry.FullName.EndsWith(".class"))
                    {
                        byte[] classData;
                        using (var ms = new MemoryStream())
                        {
                            sourceStream.CopyTo(ms);
                            classData = ms.ToArray();
                        }

                        byte[] corruptedData = CorruptClass(classData, intensity, isBurst);
                        targetStream.Write(corruptedData, 0, corruptedData.Length);
                    }
                    else
                    {
                        sourceStream.CopyTo(targetStream);
                    }
                }
            }
        }
    }

    private byte[] CorruptClass(byte[] data, int intensity, bool isBurst)
    {
        // Simple JVM Class File Parser to find Constant Pool
        // Magic (4) + Minor (2) + Major (2) + CP Count (2)
        if (data.Length < 10) return data;

        int cpCount = (data[8] << 8) | data[9];
        int currentPos = 10;

        for (int i = 1; i < cpCount; i++)
        {
            if (currentPos >= data.Length) break;

            byte tag = data[currentPos];
            int size = GetTagSize(tag, data, currentPos);

            // Corruption probability
            double prob = intensity / 100.0;
            if (isBurst) prob *= 2.0;

            if (_random.NextDouble() < prob)
            {
                CorruptConstant(data, currentPos, tag, isBurst);
            }

            if (tag == 5 || tag == 6) i++; // Long and Double take two slots
            currentPos += size;
        }

        return data;
    }

    private int GetTagSize(byte tag, byte[] data, int pos)
    {
        switch (tag)
        {
            case 7: return 3; // Class
            case 9: return 5; // Fieldref
            case 10: return 5; // Methodref
            case 11: return 5; // InterfaceMethodref
            case 8: return 3; // String
            case 3: return 5; // Integer
            case 4: return 5; // Float
            case 5: return 9; // Long
            case 6: return 9; // Double
            case 12: return 5; // NameAndType
            case 1: // Utf8
                int length = (data[pos + 1] << 8) | data[pos + 2];
                return 3 + length;
            case 15: return 4; // MethodHandle
            case 16: return 3; // MethodType
            case 18: return 5; // InvokeDynamic
            case 19: return 3; // Module
            case 20: return 3; // Package
            default: return 1;
        }
    }

    private void CorruptConstant(byte[] data, int pos, byte tag, bool isBurst)
    {
        switch (tag)
        {
            case 1: // Utf8 - swap characters or change them
                int length = (data[pos + 1] << 8) | data[pos + 2];
                if (length > 0)
                {
                    // Heuristic: Avoid strings that look like class/method names or descriptors
                    // Real class names use '/' and descriptors use '(', ')', '[', 'L', ';'
                    string value = System.Text.Encoding.UTF8.GetString(data, pos + 3, length);
                    if (value.Contains("/") || value.Contains("(") || value.Contains("[") ||
                        (value.StartsWith("L") && value.EndsWith(";")))
                    {
                        return; // Skip structural metadata to avoid crashes
                    }

                    int count = isBurst ? _random.Next(1, Math.Max(2, length / 4)) : 1;
                    for (int j = 0; j < count; j++)
                    {
                        int charPos = pos + 3 + _random.Next(length);
                        data[charPos] = (byte)_random.Next(32, 127);
                    }
                }
                break;
            case 3: // Integer
            case 4: // Float
                int iterations = isBurst ? 4 : 1;
                for (int j = 0; j < iterations; j++)
                {
                    int i = _random.Next(1, 5);
                    data[pos + i] = (byte)(data[pos + i] ^ _random.Next(255));
                }
                break;
            case 5: // Long
            case 6: // Double
                int longIterations = isBurst ? 8 : 2;
                for (int j = 0; j < longIterations; j++)
                {
                    int i = _random.Next(1, 9);
                    data[pos + i] = (byte)(data[pos + i] ^ _random.Next(255));
                }
                break;
        }
    }
}
